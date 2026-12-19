#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Cria no GitHub as issues elaboradas em docs/issues.

.DESCRIPTION
    Le arquivos .md com um cabecalho HTML contendo title, labels e milestone:

        <!--
        title: "security(x): titulo"
        labels: security, lgpd, priority:p0
        milestone: v0.2 - Seguranca & Confiabilidade
        -->

        corpo markdown...

    O script cria labels e milestones ausentes, ignora issues cujo titulo ja
    existe (aberta ou fechada) e usa --body-file para preservar markdown.

.PARAMETER Repo
    Repositorio alvo no formato owner/name.

.PARAMETER IssuesPath
    Pasta com os rascunhos .md.

.PARAMETER Only
    Filtra por nome de arquivo (sem extensao), aceita multiplos valores.

.PARAMETER DryRun
    Mostra o que seria feito sem criar labels, milestones ou issues.

.EXAMPLE
    pwsh ./scripts/create-issues.ps1 -DryRun

.EXAMPLE
    pwsh ./scripts/create-issues.ps1 -Only p0-contratos-pii, p0-email-relay-rate-limit
#>
[CmdletBinding()]
param(
    [string]$Repo = "IamThiago-IT/me",
    [string]$IssuesPath = (Join-Path $PSScriptRoot ".." "docs" "issues"),
    [string[]]$Only = @(),
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

# Mantem acentos e travessoes legiveis no console e na saida de comandos nativos.
try {
    [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
    $OutputEncoding = [System.Text.UTF8Encoding]::new($false)
}
catch {
    # Console sem suporte a UTF-8; segue com o encoding padrao.
}

$labelColors = @{
    "security"    = "B60205"
    "lgpd"        = "8B0000"
    "performance" = "0E8A16"
    "seo"         = "1D76DB"
    "a11y"        = "5319E7"
    "i18n"        = "006B75"
    "data"        = "C2E0C6"
    "testing"     = "F9D0C4"
    "ci"          = "BFD4F2"
    "dx"          = "D4C5F9"
    "content"     = "FEF2C0"
    "priority:p0" = "B60205"
    "priority:p1" = "D93F0B"
    "priority:p2" = "FBCA04"
    "priority:p3" = "FEF2C0"
}

$labelDescriptions = @{
    "security"    = "Risco de seguranca ou hardening"
    "lgpd"        = "Privacidade e protecao de dados pessoais"
    "performance" = "Performance, cache e renderizacao"
    "seo"         = "Indexacao, metadata e compartilhamento"
    "a11y"        = "Acessibilidade"
    "i18n"        = "Internacionalizacao e traducao"
    "data"        = "Modelagem de dados, migrations e integridade"
    "testing"     = "Testes automatizados"
    "ci"          = "Integracao continua e automacao"
    "dx"          = "Experiencia de desenvolvimento"
    "content"     = "Conteudo, copy e paginas publicas"
    "priority:p0" = "Corrigir imediatamente"
    "priority:p1" = "Proximo ciclo"
    "priority:p2" = "Backlog priorizado"
    "priority:p3" = "Melhoria futura"
}

function Invoke-Gh {
    param([string[]]$Arguments)

    $output = & gh @Arguments 2>&1
    if ($LASTEXITCODE -ne 0) {
        throw "gh $($Arguments -join ' ') falhou:`n$output"
    }
    return $output
}

function Read-IssueDraft {
    param([System.IO.FileInfo]$File)

    $raw = Get-Content -Path $File.FullName -Raw -Encoding utf8
    if ($raw -notmatch '(?s)^\s*<!--(.*?)-->') {
        throw "$($File.Name): cabecalho HTML com title/labels/milestone nao encontrado."
    }

    $header = $Matches[1]
    $body = ($raw -replace '(?s)^\s*<!--.*?-->', '').Trim()
    $title = $null
    $labels = @()
    $milestone = $null

    foreach ($line in ($header -split "\r?\n")) {
        if ($line -match '^\s*title:\s*(.+?)\s*$') {
            $title = $Matches[1].Trim().Trim('"')
        }
        elseif ($line -match '^\s*labels:\s*(.+?)\s*$') {
            $labels = @($Matches[1].Split(',') | ForEach-Object { $_.Trim() } | Where-Object { $_ })
        }
        elseif ($line -match '^\s*milestone:\s*(.+?)\s*$') {
            $milestone = $Matches[1].Trim().Trim('"')
        }
    }

    if (-not $title) {
        throw "$($File.Name): campo 'title' ausente ou vazio."
    }
    if (-not $body) {
        throw "$($File.Name): corpo da issue vazio."
    }

    return [pscustomobject]@{
        Name      = $File.BaseName
        Title     = $title
        Body      = $body
        Labels    = $labels
        Milestone = $milestone
    }
}

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw "GitHub CLI (gh) nao encontrado no PATH."
}

$drafts = @(
    Get-ChildItem -Path $IssuesPath -Filter "*.md" -File |
        Where-Object { $_.BaseName -notin @("README", "BACKLOG") } |
        Sort-Object Name |
        ForEach-Object { Read-IssueDraft -File $_ }
)

if ($Only.Count -gt 0) {
    $drafts = @($drafts | Where-Object { $Only -contains $_.Name })
    if ($drafts.Count -eq 0) {
        throw "Nenhum rascunho corresponde a -Only $($Only -join ', ')."
    }
}

Write-Host "Repositorio : $Repo"
Write-Host "Rascunhos   : $($drafts.Count)"
Write-Host "DryRun      : $DryRun"
Write-Host ""

$existingTitles = @(Invoke-Gh @("issue", "list", "--repo", $Repo, "--state", "all", "--limit", "500", "--json", "title", "--jq", ".[].title"))
$existingLabels = @(Invoke-Gh @("label", "list", "--repo", $Repo, "--limit", "200", "--json", "name", "--jq", ".[].name"))
$existingMilestones = @()
try {
    $existingMilestones = @(Invoke-Gh @("api", "repos/$Repo/milestones?state=all&per_page=100", "--jq", ".[].title"))
}
catch {
    Write-Warning "Nao foi possivel listar milestones; seguindo sem milestone."
}

$neededLabels = @($drafts | ForEach-Object { $_.Labels } | Sort-Object -Unique)
$neededMilestones = @($drafts | Where-Object { $_.Milestone } | ForEach-Object { $_.Milestone } | Sort-Object -Unique)

foreach ($label in $neededLabels) {
    if ($existingLabels -contains $label) { continue }

    $color = if ($labelColors.ContainsKey($label)) { $labelColors[$label] } else { "EDEDED" }
    $description = if ($labelDescriptions.ContainsKey($label)) { $labelDescriptions[$label] } else { "Issue label" }

    if ($DryRun) {
        Write-Host "[dry-run] criaria label '$label' ($color)"
        continue
    }

    Invoke-Gh @("label", "create", $label, "--repo", $Repo, "--color", $color, "--description", $description, "--force") | Out-Null
    Write-Host "[ok] label criada: $label"
}

foreach ($milestone in $neededMilestones) {
    if ($existingMilestones -contains $milestone) { continue }

    if ($DryRun) {
        Write-Host "[dry-run] criaria milestone '$milestone'"
        continue
    }

    Invoke-Gh @("api", "--method", "POST", "repos/$Repo/milestones", "-f", "title=$milestone") | Out-Null
    Write-Host "[ok] milestone criada: $milestone"
}

$created = 0
$skipped = 0

foreach ($draft in $drafts) {
    if ($existingTitles -contains $draft.Title) {
        Write-Host "[skip] ja existe: $($draft.Title)"
        $skipped++
        continue
    }

    if ($DryRun) {
        $labelList = if ($draft.Labels.Count -gt 0) { $draft.Labels -join ", " } else { "(nenhuma)" }
        $milestoneLabel = if ($draft.Milestone) { $draft.Milestone } else { "(nenhuma)" }
        Write-Host "[dry-run] criaria: $($draft.Title)"
        Write-Host "          labels: $labelList | milestone: $milestoneLabel"
        $created++
        continue
    }

    $tempFile = Join-Path ([System.IO.Path]::GetTempPath()) ("issue-$($draft.Name).md")
    Set-Content -Path $tempFile -Value $draft.Body -Encoding utf8

    try {
        $arguments = @("issue", "create", "--repo", $Repo, "--title", $draft.Title, "--body-file", $tempFile)

        if ($draft.Labels.Count -gt 0) {
            $arguments += @("--label", ($draft.Labels -join ","))
        }
        if ($draft.Milestone) {
            $arguments += @("--milestone", $draft.Milestone)
        }

        $url = Invoke-Gh $arguments
        Write-Host "[ok] $url"
        $created++
    }
    finally {
        Remove-Item -Path $tempFile -ErrorAction SilentlyContinue
    }
}

Write-Host ""
if ($DryRun) {
    Write-Host "Resumo (DryRun): $created processada(s), $skipped ignorada(s). Nada foi alterado no GitHub."
}
else {
    Write-Host "Resumo: $created criada(s), $skipped ignorada(s)."
}
