variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "Project name"
  type        = string
  default     = "mediconnect"
}

variable "allowed_ssh_cidr" {
  description = "Approved IP address for SSH"
  type        = string
}
variable "ami_id" {
  description = "Ubuntu AMI ID for EC2"
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}