variable "project_uuid" {
  description = "The project UUID for SUMBER OS"
  type        = string
  default     = "ba1369e4-eb40-46c8-a4c9-90d868773298"
}

locals {
  panel_index_b64    = base64encode(file("${path.module}/index.html"))
  panel_manifest_b64 = base64encode(file("${path.module}/daftar_berkas.json"))
}

terraform {
  required_providers {
    coder = {
      source  = "coder/coder"
      version = "~> 1.0"
    }
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {}

data "coder_workspace" "me" {}

resource "docker_image" "sumber_os" {
  name         = "ubuntu:22.04"
  keep_locally = true
}

resource "docker_container" "workspace" {
  count = data.coder_workspace.me.start_count
  image = docker_image.sumber_os.name
  name  = "coder-${data.coder_workspace.me.owner}-${data.coder_workspace.me.name}"

  # Mount volume untuk persistensi data
  mounts {
    target    = "/home/coder"
    source    = "/var/lib/coder/volumes/${data.coder_workspace.me.id}"
    type      = "bind"
    read_only = false
  }

  # Expose port jika ada UI web
  ports {
    internal = 8080
    external = 8080
  }

  env = [
    "CODER_AGENT_TOKEN=${coder_agent.main.token}",
  ]

  command = ["sleep", "infinity"] # Jaga container tetap hidup
}

resource "coder_agent" "main" {
  os   = "linux"
  arch = "amd64"

  # Install coder agent binary
  startup_script = <<EOT
    #!/bin/sh
    set -eu

    apt-get update
    DEBIAN_FRONTEND=noninteractive apt-get install -y python3

    mkdir -p /opt/sumber-os
    printf '%s' '${local.panel_index_b64}' | base64 -d > /opt/sumber-os/index.html
    printf '%s' '${local.panel_manifest_b64}' | base64 -d > /opt/sumber-os/daftar_berkas.json

    nohup python3 -m http.server 8080 --bind 0.0.0.0 --directory /opt/sumber-os >/var/log/sumber-os-ui.log 2>&1 &
  EOT
}

resource "coder_app" "web_ui" {
  agent_id     = coder_agent.main.id
  slug         = "sumber-os-ui"
  display_name = "SUMBER OS Panel"
  url          = "http://localhost:8080"
  icon         = "/icon/code.svg"
  subdomain    = false
  share        = "owner"
}
