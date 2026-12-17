variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "MediConnect project"
  type        = string
  default     = "mediconnect"
}

variable "allowed_ssh_cidr" {
  description = "Approved IP address for SSH"
  type        = string
  default     = "16.4.42.239/32"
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
variable "release_bucket_name" {
  description = "Administrator-approved MediConnect release bucket"
  type        = string
  default     = "mediconnect-releases-mediconnect-team1"
}
