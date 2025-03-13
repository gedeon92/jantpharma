
COUVEUSEAMAR



docker run -e 'ACCEPT_EULA=Y' -e 'SA_PASSWORD=@marLammpe4' \
-p 1433:1433 --name sqlserver_container -d mcr.microsoft.com/mssql/server:2022-latest


docker cp /Users/user/Downloads/COUVEUSEAMAR sqlserver_container:/backupfile

docker exec -it sqlserver_container /opt/mssql-tools/bin/sqlcmd \
   -S localhost -U SA -P "YourStrong!Passw0rd" \
   -Q "RESTORE DATABASE YourDatabaseName FROM DISK = '/backupfile' WITH MOVE 'LogicalDataName' TO '/var/opt/mssql/data/YourDatabaseName.mdf', MOVE 'LogicalLogName' TO '/var/opt/mssql/data/YourDatabaseName_log.ldf'"



docker exec -it sqlserver_container /opt/mssql-tools/bin/sqlcmd \
   -S localhost -U SA -P "@marLammpe4" \
   -Q "RESTORE DATABASE COUVEUSEAMAR FROM DISK = '/backupfile' WITH MOVE 'COUVEUSEAMAR' TO '/var/opt/mssql/data/YourDatabaseName.mdf', MOVE 'COUVEUSEAMAR_log' TO 'C:\Program Files\Microsoft SQL Server\MSSQL12.SQL2014\MSSQL\DATA\COUVEUSEAMAR_log.ldf'"


docker exec -it sqlserver_container /opt/mssql-tools/bin/sqlcmd \
   -S localhost -U SA -P "@marLammpe4" \
   -Q "RESTORE FILELISTONLY FROM DISK = '/backupfile'"


C:\Program Files\Microsoft SQL Server\MSSQL12.SQL2014\MSSQL\DATA\COUVEUSEAMAR.mdf
C:\Program Files\Microsoft SQL Server\MSSQL12.SQL2014\MSSQL\DATA\COUVEUSEAMAR_log.ldf