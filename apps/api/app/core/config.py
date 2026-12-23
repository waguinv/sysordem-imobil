"""Configuração lida do ambiente. Segredos nunca têm valor padrão utilizável."""

from functools import lru_cache

from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    environment: str = "development"
    # Conexão da aplicação: papel SEM superuser e SEM BYPASSRLS (sujeito ao RLS).
    database_url: str = "postgresql+psycopg://imobil_app:local_only@localhost:5432/imobil"
    # Conexão das migrations: papel dono das tabelas.
    migration_database_url: str | None = None

    jwt_secret: str = Field(min_length=32)
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 60
    jwt_issuer: str = "sysordem-imobil"

    cors_origins: list[str] = ["http://localhost:3000"]

    # Validade padrão da reserva de lote (hipótese: 72 h; configurável por empresa em fase futura)
    reservation_default_hours: int = 72
    reservation_max_hours: int = 720
    # Validade padrão/máxima da proposta em dias (hipótese: 7 / 90)
    proposal_default_days: int = 7
    proposal_max_days: int = 90

    # Fuso das datas de negócio (vencimentos, validade, atraso)
    business_timezone: str = "America/Sao_Paulo"

    # Pagamentos (Fase 4a). O PSP "sandbox" simula cobranças Pix/boleto e assina seus webhooks com
    # HMAC-SHA256. Fica DESLIGADO em produção (a menos que habilitado explicitamente). Sem segredo
    # configurado, um segredo aleatório é gerado por processo (bom para dev; webhooks externos exigem
    # PAYMENTS_SANDBOX_SECRET fixo).
    payments_sandbox_enabled: bool | None = None
    payments_sandbox_secret: str | None = Field(default=None, min_length=32)
    # Fase 5c: sandbox do PSP da PLATAFORMA (cobra a assinatura SaaS). Separado do sandbox das empresas e
    # PROIBIDO em produção — senão o simulador deixaria um proprietário "pagar" a própria assinatura.
    billing_sandbox_enabled: bool | None = None
    # Janela aceita para o carimbo de tempo do webhook (proteção contra replay)
    payments_webhook_tolerance_seconds: int = 300

    # PSP real: Asaas (API v3).
    # - Empresas: cada uma liga a PRÓPRIA conta Asaas em Configurações → Recebimentos (o dinheiro cai na
    #   conta dela). A chave de API fica cifrada no banco (AES-256-GCM) com PAYMENTS_CREDENTIALS_KEY
    #   (base64 de 32 bytes, fora do banco e do Git); o webhook é registrado na conta dela com um token
    #   próprio, guardado só como hash.
    # - Plataforma (assinatura SaaS): conta Asaas da SysOrdem, configurada só pelo ambiente.
    payments_credentials_key: str | None = None
    public_api_url: str | None = None  # ex.: https://api.imobil.sysordemsistemas.com.br (URL dos webhooks)

    # E-mail da API (redefinir senha, convite). Mesmas variáveis SMTP_* do Documenso. Sem SMTP_HOST ou sem
    # PUBLIC_WEB_URL (endereço do sistema, para os links), o envio fica desligado e nada quebra.
    public_web_url: str | None = None  # ex.: https://imobil.sysordemsistemas.com.br
    smtp_host: str | None = None
    smtp_port: int = 587  # 587 = STARTTLS; 465 = SSL direto
    smtp_username: str | None = None
    smtp_password: str | None = None
    smtp_from_address: str | None = None
    smtp_from_name: str = "SysOrdem Imobil"
    smtp_timeout_seconds: float = 15.0
    password_reset_minutes: int = 30
    invite_days: int = 7
    asaas_http_timeout_seconds: float = 20.0
    billing_asaas_api_key: str | None = None
    billing_asaas_environment: str = "sandbox"  # sandbox | production
    billing_asaas_webhook_token: str | None = Field(default=None, min_length=32)

    # Assinatura eletrônica. Provedor real: Documenso auto-hospedado (API v2). O simulador ("sandbox")
    # fica fora de produção por padrão, como o de pagamentos.
    documenso_url: str | None = None  # ex.: https://assinar.suaempresa.com.br (sem /api/v2)
    documenso_api_token: str | None = None
    documenso_webhook_secret: str | None = Field(default=None, min_length=32)
    esign_sandbox_enabled: bool | None = None
    esign_http_timeout_seconds: float = 20.0

    # Cadastro de empresas pelo site. Vazio = fechado em produção e aberto nos demais ambientes. Fechado, só
    # entra quem tiver o código de convite; sem código configurado, ninguém se cadastra.
    signup_open: bool | None = None
    signup_invite_code: str | None = Field(default=None, min_length=16)

    # Site público (Fase 5a): limite do formulário de contato (por empresa e por contato)
    public_leads_per_tenant_per_hour: int = 60
    public_leads_per_contact_per_hour: int = 3

    # Portal do comprador: sessão e validade do convite
    portal_token_minutes: int = 120
    portal_invite_days: int = 7

    login_max_failures: int = 5
    login_window_seconds: int = 900

    # Fase 6a: camada HTTP
    max_body_bytes: int = 5 * 1024 * 1024  # extrato OFX/CSV de até 2 MB em JSON cabe com folga
    webhook_rate_per_minute: int = 600  # por IP de origem, nas rotas /api/v1/webhooks/*

    # Limites por IP do visitante (o web repassa o IP assinado com CLIENT_IP_SECRET); sem segredo, desligados.
    client_ip_secret: str | None = Field(default=None, min_length=32)
    ip_login_failures: int = 20  # erros de login (painel, MFA, portal, links) por IP em 15 min
    ip_forgot_per_hour: int = 10
    ip_signup_per_hour: int = 5
    ip_leads_per_hour: int = 10

    # Monitoramento: rota interna /ops/status (fora do nginx; o deploy/monitor.sh chama pela porta local).
    # Sem OPS_TOKEN a rota não existe (404).
    ops_token: str | None = Field(default=None, min_length=24)
    ops_max_errors_15m: int = 10  # respostas 5xx em 15 min a partir das quais a API está "degradada"
    ops_db_slow_ms: float = 1000.0
    log_format: str | None = None  # "json" | "text"; padrão: json em produção/staging
    log_level: str = "INFO"
    db_connect_timeout_seconds: int = 5
    db_pool_timeout_seconds: float = 10.0
    # Por processo. Deve cobrir as threads que atendem requisições ao mesmo tempo (Fase 6b: 5+10 limitava
    # a carga). Some todos os processos/réplicas e confira com max_connections do PostgreSQL.
    db_pool_size: int = 20
    db_max_overflow: int = 10

    @field_validator("jwt_secret")
    @classmethod
    def _no_placeholder(cls, v: str) -> str:
        if v.upper().startswith("CHANGE_ME"):
            raise ValueError("JWT_SECRET ainda está com o valor de exemplo")
        return v

    @field_validator("payments_sandbox_secret", mode="before")
    @classmethod
    def _no_placeholder_sandbox(cls, v: str | None) -> str | None:
        if v is None or not str(v).strip():
            return None  # vazio (ex.: docker compose sem a variável) = não configurado
        if str(v).upper().startswith("CHANGE_ME"):
            raise ValueError("PAYMENTS_SANDBOX_SECRET ainda está com o valor de exemplo")
        return v

    @field_validator("documenso_url", "documenso_api_token", "documenso_webhook_secret", mode="before")
    @classmethod
    def _blank_documenso(cls, v: str | None) -> str | None:
        if v is None or not str(v).strip():
            return None  # vazio = assinatura eletrônica real não configurada
        if str(v).upper().startswith("CHANGE_ME"):
            raise ValueError("Configuração do Documenso ainda está com o valor de exemplo")
        return str(v).strip()

    @field_validator("signup_open", "signup_invite_code", mode="before")
    @classmethod
    def _blank_signup(cls, v: object) -> object:
        return (v.strip() or None) if isinstance(v, str) else v  # vazio (docker compose) = não configurado

    @property
    def signup_is_open(self) -> bool:
        return not self.is_production if self.signup_open is None else self.signup_open

    @field_validator("ops_token", "client_ip_secret", mode="before")
    @classmethod
    def _blank_ops(cls, v: str | None) -> str | None:
        if v is None or not str(v).strip():
            return None
        if str(v).upper().startswith("CHANGE_ME"):
            raise ValueError("OPS_TOKEN/CLIENT_IP_SECRET ainda está com o valor de exemplo")
        return str(v).strip()

    @field_validator(
        "payments_credentials_key",
        "public_api_url",
        "public_web_url",
        "smtp_host",
        "smtp_username",
        "smtp_password",
        "smtp_from_address",
        "billing_asaas_api_key",
        "billing_asaas_webhook_token",
        mode="before",
    )
    @classmethod
    def _blank_asaas(cls, v: str | None) -> str | None:
        if v is None or not str(v).strip():
            return None
        if str(v).upper().startswith("CHANGE_ME"):
            raise ValueError("Configuração do Asaas ainda está com o valor de exemplo")
        return str(v).strip().rstrip("/")

    @field_validator("billing_asaas_environment")
    @classmethod
    def _asaas_env(cls, v: str) -> str:
        if v not in ("sandbox", "production"):
            raise ValueError("BILLING_ASAAS_ENVIRONMENT deve ser sandbox ou production")
        return v

    @property
    def email_enabled(self) -> bool:
        return bool(self.smtp_host and self.smtp_from_address and self.public_web_url)

    @property
    def billing_asaas_configured(self) -> bool:
        return bool(self.billing_asaas_api_key and self.billing_asaas_webhook_token)

    @property
    def is_production(self) -> bool:
        return self.environment == "production"

    @model_validator(mode="after")
    def _no_billing_sandbox_in_production(self) -> "Settings":
        if self.is_production and self.billing_sandbox_enabled:
            raise ValueError("BILLING_SANDBOX_ENABLED não pode ser ligado em produção")
        return self

    @model_validator(mode="after")
    def _production_guards(self) -> "Settings":
        """Fase 6a: em produção, recusa subir com configuração de desenvolvimento."""
        if not self.is_production:
            return self
        problems = []
        if "local_only" in self.database_url or "CHANGE_ME" in self.database_url:
            problems.append("DATABASE_URL usa a senha de exemplo")
        if self.migration_database_url and self.migration_database_url == self.database_url:
            problems.append("a API não pode usar o papel das migrations")
        bad_origins = [o for o in self.cors_origins if not o.startswith("https://")]
        if bad_origins:
            problems.append(f"CORS_ORIGINS precisa ser https em produção: {bad_origins}")
        if self.payments_sandbox_enabled:
            problems.append("PAYMENTS_SANDBOX_ENABLED não pode ser ligado em produção")
        if self.esign_sandbox_enabled:
            problems.append("ESIGN_SANDBOX_ENABLED não pode ser ligado em produção")
        if self.billing_asaas_api_key and self.billing_asaas_environment != "production":
            problems.append("BILLING_ASAAS_ENVIRONMENT precisa ser production em produção")
        if self.public_api_url and not self.public_api_url.startswith("https://"):
            problems.append("PUBLIC_API_URL precisa ser https em produção")
        if len(self.jwt_secret) < 48:
            problems.append("JWT_SECRET deve ter 48+ caracteres em produção")
        if problems:
            raise ValueError("Configuração inválida para produção: " + "; ".join(problems))
        return self

    @property
    def effective_log_format(self) -> str:
        if self.log_format in ("json", "text"):
            return self.log_format
        return "json" if self.environment in ("production", "staging") else "text"

    @property
    def billing_sandbox(self) -> bool:
        if self.is_production:
            return False
        return True if self.billing_sandbox_enabled is None else self.billing_sandbox_enabled

    @property
    def esign_sandbox(self) -> bool:
        if self.is_production:
            return False
        return True if self.esign_sandbox_enabled is None else self.esign_sandbox_enabled

    @property
    def documenso_configured(self) -> bool:
        return bool(self.documenso_url and self.documenso_api_token and self.documenso_webhook_secret)

    @property
    def sandbox_enabled(self) -> bool:
        if self.payments_sandbox_enabled is None:
            return not self.is_production
        return self.payments_sandbox_enabled


@lru_cache
def get_settings() -> Settings:
    return Settings()  # type: ignore[call-arg]
