ARG DOTNET_SDK_VERSION=10.0
ARG DOTNET_RUNTIME_VERSION=10.0
ARG PORT=1920

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_SDK_VERSION} AS base
ARG PORT
ENV PORT=$PORT

WORKDIR /src

COPY Directory.Build.props Directory.Packages.props ./

COPY backend/server/Shiron.HonamiSystem.Server.csproj ./backend/server/
COPY backend/db/Shiron.HonamiSystem.DB.csproj ./backend/db/
COPY backend/engine/Shiron.HonamiSystem.Engine.csproj ./backend/engine/
COPY backend/sdk/Shiron.HonamiSystem.SDK.csproj ./backend/sdk/
COPY plugins/weather/Shiron.HonamiSystem.Weather.csproj ./plugins/weather/

RUN dotnet restore "./backend/server/Shiron.HonamiSystem.Server.csproj"

COPY backend ./backend
COPY plugins ./plugins

FROM base AS development
WORKDIR /src/backend/server
ENV ASPNETCORE_ENVIRONMENT=Development
ENV ASPNETCORE_HTTP_PORTS=${PORT}
EXPOSE $PORT
ENTRYPOINT ["dotnet", "watch", "--non-interactive", "run", "--no-launch-profile"]

FROM base AS build
WORKDIR /src/backend/server
RUN dotnet build "Shiron.HonamiSystem.Server.csproj" -c Release -o /app/build --no-restore

FROM build AS publish
RUN dotnet publish "Shiron.HonamiSystem.Server.csproj" -c Release -o /app/publish /p:UseAppHost=false --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_RUNTIME_VERSION} AS production
ARG PORT
ENV PORT=$PORT
ENV ASPNETCORE_HTTP_PORTS=$PORT

WORKDIR /app
EXPOSE $PORT
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Shiron.HonamiSystem.Server.dll"]
