# ---------------------------------------------------------------------------
# Security group: PUBLIC EC2 (created only when public_instances is non-empty)
# ---------------------------------------------------------------------------
resource "aws_security_group" "public" {
  count = length(var.public_instances) > 0 ? 1 : 0

  name        = "${var.name}-public-ec2-sg"
  description = "Security group for public EC2 instances"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2-sg"
  })
}

locals {
  public_ingress_flat = {
    for pair in flatten([
      for idx, rule in var.public_ingress_rules : [
        for cidr in rule.cidr_blocks : {
          key         = "${idx}-${replace(cidr, "/", "_")}"
          description = rule.description
          protocol    = rule.protocol
          from_port   = rule.from_port
          to_port     = rule.to_port
          cidr        = cidr
        }
      ]
    ]) : pair.key => pair
  }
}

resource "aws_vpc_security_group_ingress_rule" "public" {
  for_each = length(var.public_instances) > 0 ? local.public_ingress_flat : {}

  security_group_id = aws_security_group.public[0].id
  description       = each.value.description
  ip_protocol       = each.value.protocol
  from_port         = each.value.from_port
  to_port           = each.value.to_port
  cidr_ipv4         = each.value.cidr

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2-ingress-${each.key}"
  })
}

resource "aws_vpc_security_group_egress_rule" "public_all" {
  count = length(var.public_instances) > 0 ? 1 : 0

  security_group_id = aws_security_group.public[0].id
  description       = "Allow all outbound"
  ip_protocol       = "-1"
  cidr_ipv4         = "0.0.0.0/0"

  tags = merge(var.tags, {
    Name = "${var.name}-public-ec2-egress-all"
  })
}

# ---------------------------------------------------------------------------
# Security group: PRIVATE EC2 (created only when private_instances is non-empty)
# ---------------------------------------------------------------------------
resource "aws_security_group" "private" {
  count = length(var.private_instances) > 0 ? 1 : 0

  name        = "${var.name}-private-ec2-sg"
  description = "Security group for private EC2 instances"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2-sg"
  })
}

resource "aws_vpc_security_group_ingress_rule" "private_ssh_from_vpc" {
  for_each = length(var.private_instances) > 0 ? var.private_instances : {}

  security_group_id = aws_security_group.private[0].id
  description       = "SSH from within the VPC"
  ip_protocol       = "tcp"
  from_port         = 22
  to_port           = 22
  cidr_ipv4         = var.vpc_cidr_block

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2-ssh-${each.key}"
  })
}

resource "aws_vpc_security_group_egress_rule" "private_all" {
  count = length(var.private_instances) > 0 ? 1 : 0

  security_group_id = aws_security_group.private[0].id
  description       = "Allow all outbound"
  ip_protocol       = "-1"
  cidr_ipv4         = "0.0.0.0/0"

  tags = merge(var.tags, {
    Name = "${var.name}-private-ec2-egress-all"
  })
}

# ---------------------------------------------------------------------------
# Public EC2 instances (for_each)
# ---------------------------------------------------------------------------
resource "aws_instance" "public" {
  for_each = var.public_instances

  ami                         = coalesce(each.value.ami_id, var.ami_id)
  instance_type               = coalesce(each.value.instance_type, var.default_public_instance_type)
  subnet_id                   = each.value.subnet_id
  vpc_security_group_ids      = [aws_security_group.public[0].id]
  associate_public_ip_address = true
  key_name                    = var.key_name

  root_block_device {
    volume_size = coalesce(each.value.root_volume_size, var.public_root_volume_size)
    volume_type = "gp3"
    encrypted   = true
  }

  tags = merge(var.tags, each.value.tags, {
    Name = "${var.name}-public-${each.key}"
    Tier = "public"
  })
}

# ---------------------------------------------------------------------------
# Private EC2 instances (for_each)
# ---------------------------------------------------------------------------
resource "aws_instance" "private" {
  for_each = var.private_instances

  ami                         = coalesce(each.value.ami_id, var.ami_id)
  instance_type               = coalesce(each.value.instance_type, var.default_private_instance_type)
  subnet_id                   = each.value.subnet_id
  vpc_security_group_ids      = [aws_security_group.private[0].id]
  associate_public_ip_address = false
  key_name                    = var.key_name

  root_block_device {
    volume_size = coalesce(each.value.root_volume_size, var.private_root_volume_size)
    volume_type = "gp3"
    encrypted   = true
  }

  tags = merge(var.tags, each.value.tags, {
    Name = "${var.name}-private-${each.key}"
    Tier = "private"
  })
}
