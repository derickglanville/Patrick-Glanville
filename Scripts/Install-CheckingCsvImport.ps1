param([string]$TaskName = 'Patrick Glanville - Checking CSV Import')

$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot 'process_checking_csv.py'
$root = Split-Path $PSScriptRoot -Parent
$pythonw = (Get-Command pythonw.exe -ErrorAction Stop).Source
$action = New-ScheduledTaskAction -Execute $pythonw -Argument ('"{0}" --scheduled' -f $script) -WorkingDirectory $root
$triggers = @(
    (New-ScheduledTaskTrigger -Daily -At ([datetime]::Today.AddHours(9).AddMinutes(30))),
    (New-ScheduledTaskTrigger -Daily -At ([datetime]::Today.AddHours(16).AddMinutes(30)))
)
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 8) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $triggers -Settings $settings -Description 'At 9:30 AM and 4:30 PM, import posted Checking CSV rows and send encrypted Spending data to private Firebase Admin storage.' -Force | Out-Null
Get-ScheduledTask -TaskName $TaskName | Select-Object TaskName, State
