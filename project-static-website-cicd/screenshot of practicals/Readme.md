Deployed Todo Application (AWS EC2)
Full-stack Todo web application deployed on an AWS EC2 Windows Server instance (srushti-instance) running in the ap-south-1b (Mumbai) availability zone and accessible publicly over port 3000.

Deployment & Output Screenshots
1. AWS EC2 Instance Running

![alt text](image-1.png)

2. Windows Server Environment (RDP)
Remote Desktop session connected to the EC2 Windows Server hosting the application.
![alt text](image-2.png)

3. Application Login & Account Registration
Todo App running locally on the EC2 server at http://localhost:3000/login?registered=1 after creating a new account.
![alt text](image-3.png)
4. Task Dashboard & CRUD Functionality
Authenticated user dashboard (http://localhost:3000/tasks) showing an active task (Documentation — complete documents for todoapp, Due 2026-12-21, Status Pending) with Edit/Delete actions.
![alt text](image-4.png)
5. Public Mobile Access via EC2 Public IP
Todo App accessed externally from a mobile browser at http://52.66.250.81:3000, confirming inbound traffic and deployment are live.
![alt text](image-5.png)