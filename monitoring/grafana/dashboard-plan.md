# MediConnect Monitoring Dashboard

## Project
MediConnect - Doctor Appointment Booking System

## Owner
Kamal Sharma

## Responsibility
Monitoring and Site Reliability Engineering

## Monitoring Tools
- Prometheus
- Grafana
- Loki
- Tempo
- k6

## Dashboard Panels

1. Application Availability
   - Monitor website health and uptime.
   - Data source: Prometheus

2. CPU Utilization
   - Monitor server CPU usage.
   - Data source: Prometheus + Node Exporter

3. Memory Utilization
   - Monitor server RAM usage.
   - Data source: Prometheus + Node Exporter

4. HTTP Request Rate
   - Monitor requests per second.
   - Data source: Application metrics

5. HTTP Error Rate
   - Monitor failed requests.
   - Data source: Application metrics

6. Response Time
   - Monitor application latency.
   - Data source: Application metrics

7. Application Logs
   - Investigate application errors.
   - Data source: Loki

8. Distributed Tracing
   - Investigate request execution.
   - Data source: Tempo

## Planned Alerts

- Application unavailable
- CPU usage above 80% for 5 minutes
- Memory usage above 85% for 5 minutes
- HTTP 5xx error rate above 5% for 5 minutes
- P95 response time above 1 second for 5 minutes

## Current Status
Planning completed.
Application deployment pending.

## Next Steps
- Connect deployed application.
- Configure metrics collection.
- Configure log collection.
- Enable tracing if backend supports it.
- Build Grafana dashboard.
- Validate alerts.
