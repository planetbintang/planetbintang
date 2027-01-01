# PlanetBintang Cloud Architecture

Central Control Panel → Configuration API & System Registry → Authentication & IAM → Tenant Management → Network/DNS API and Cloud Resource API → Infrastructure Management Layer → Server, VM, Storage, Network, Database → Physical Data Center & Cloud Infrastructure (hardware, virtualization, internet, power, cooling).

GitHub Pages serves the static UI only. All privileged operations, secrets, authorization, tenant isolation, job queues, and persistence must live in a separately deployed backend. Never expose provider credentials in browser assets.
