$connectionString = "Server=mysql-1c1807e4-kalashettyumashree-fc5d.i.aivencloud.com;Port=22099;User ID=avnadmin;Password=<your-password>;Database=defaultdb;"

$sqlFile = "C:\Users\User\LMS\backend\src\config\migrations\001_initial_schema.sql"

# Read the SQL file
$sql = Get-Content $sqlFile -Raw -Encoding UTF8

# Connect and execute
try {
    $connection = New-Object MySql.Data.MySqlClient.MySqlConnection
    $connection.ConnectionString = $connectionString
    $connection.Open()
    
    Write-Host "Connected to database..."
    
    $command = $connection.CreateCommand()
    $command.CommandText = $sql
    
    $result = $command.ExecuteNonQuery()
    
    Write-Host "✓ Database migration executed successfully!"
    Write-Host "Tables created: users, subjects, sections, videos, enrollments, video_progress, refresh_tokens"
}
catch {
    Write-Host "✗ Error: $_"
    exit 1
}
finally {
    if ($connection.State -eq 'Open') {
        $connection.Close()
        $connection.Dispose()
    }
}
