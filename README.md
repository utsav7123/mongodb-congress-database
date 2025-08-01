# CMPT 354 Assignment 4 - MongoDB Queries and Web API

This repository contains Assignment 4 for CMPT 354, focusing on MongoDB database queries and web application development using Flask with MongoDB.

## 📋 Project Overview

This assignment consists of two main parts:
1. **Problem 1**: MongoDB querying using the MongoDB shell
2. **Problem 2**: Web API development using Flask and MongoDB

The project uses a US Congress database containing information about legislators and committees stored as JSON documents in MongoDB.

## 🏗️ Project Structure

```
├── A4/
│   └── A4/
│       ├── A4.ipynb                 # Main assignment notebook
│       ├── congress/                # Congress database files
│       │   ├── committees.json
│       │   ├── people.json
│       │   └── mongodb-dump.tgz     # MongoDB database dump
│       ├── p1/                      # Problem 1: MongoDB queries
│       │   ├── a.js                 # Query for legislators named "Smith"
│       │   ├── b.js                 # Query for legislators born in specific date range
│       │   ├── c.js                 # Query for current female Democratic legislators
│       │   ├── d.js                 # Query for Senators who served as Representatives
│       │   ├── e.js                 # Query for specific committee member
│       │   ├── f.js                 # Query for NY legislators not in committees
│       │   └── g.js                 # Aggregation query for legislators by state/gender
│       └── p2/                      # Problem 2: Flask web API
│           └── app.py               # Flask application with MongoDB integration
├── docker-compose.yaml             # Docker configuration
└── A4.zip                          # Original assignment archive
```

## 🚀 Getting Started

### Prerequisites

- MongoDB
- Python 3.x
- Flask
- PyMongo
- Docker (optional)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cmpt354_Assignment4
   ```

2. **Set up MongoDB**
   - Start MongoDB service
   - Restore the database from the dump:
   ```bash
   cd A4/A4/congress
   mongorestore --gzip --archive=mongodb-dump.tgz
   ```

3. **Verify database setup**
   ```bash
   mongosh congress --quiet --eval 'printjson(db.people.find().limit(1).toArray())'
   mongosh congress --quiet --eval 'printjson(db.committees.find().limit(1).toArray())'
   ```

### Using Docker (Alternative)

If using the provided Docker environment:

1. **Start services**
   ```bash
   docker-compose up -d
   ```

2. **Access MongoDB with connection string**
   ```bash
   mongosh mongodb://mongodb:27017/congress --quiet --eval 'printjson(db.people.find().limit(1).toArray())'
   ```

## 💾 Database Schema

### Collections

#### `people` Collection
Contains information about US legislators:
- `_id`: Person ID
- `name`: Full name
- `gender`: Gender (M/F)
- `birthday`: Date of birth
- `roles`: Array of roles served
  - `type`: "rep" (Representative) or "sen" (Senator)
  - `current`: 1 if currently serving
  - `state`: State abbreviation
  - `party`: Political party

#### `committees` Collection
Contains information about congressional committees:
- `_id`: Committee code
- `name`: Committee name
- `members`: Array of committee members
- `subcommittees`: Array of subcommittees (if any)

## 🔍 Problem 1: MongoDB Queries

The `p1/` directory contains MongoDB shell queries for various data retrieval tasks:

- **a.js**: Find legislators with last name "Smith"
- **b.js**: Find current legislators born between specific dates
- **c.js**: Find current female Democratic legislators with age calculation
- **d.js**: Find current Senators who previously served as Representatives
- **e.js**: Find specific committee member by role and subcommittee
- **f.js**: Find NY legislators not serving on any committee
- **g.js**: Aggregate legislators by state and gender

### Running Queries

Execute individual queries:
```bash
mongosh congress --quiet -f p1/a.js
```

Or run them interactively:
```bash
mongosh congress
> load("p1/a.js")
```

## 🌐 Problem 2: Flask Web API

The `p2/app.py` file contains a Flask web application that provides RESTful API endpoints for the Congress database.

### Running the Flask Application

1. **Install dependencies**
   ```bash
   pip install flask flask-pymongo
   ```

2. **Start the application**
   ```bash
   cd A4/A4/p2
   python app.py
   ```

3. **Access the API**
   - Base URL: `http://localhost:5000`
   - Example endpoint: `http://localhost:5000/getByState/CA`

### API Endpoints

- `GET /`: Example endpoint showing legislators named "Smith"
- `GET /getByState/<state_code>`: Get legislators by state code
- Additional endpoints as implemented in the assignment

## 🛠️ Technologies Used

- **Database**: MongoDB
- **Backend**: Python Flask
- **MongoDB Driver**: PyMongo
- **Development Environment**: Jupyter Notebook
- **Containerization**: Docker

## 📝 Assignment Requirements

This assignment covers:
- MongoDB query syntax and operations
- Regular expressions in MongoDB
- Date operations and comparisons
- Aggregation pipelines
- Web API development with Flask
- Integration of MongoDB with Python applications

## 🎯 Learning Objectives

- Understanding NoSQL database operations
- Writing complex MongoDB queries
- Working with JSON documents
- Building web APIs with database integration
- Using aggregation for data analysis

## 📚 Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [PyMongo Documentation](https://pymongo.readthedocs.io/)
- [MongoDB Tips (Course Reference)](https://docs.google.com/document/d/1AaFotV4RMEnQTWAAqztMN5lsvsINPzCA6n7KB9GmZsE/edit?usp=sharing)

## 📤 Submission

Assignment submission includes:
- Completed MongoDB queries in `p1/` directory
- Flask web application in `p2/` directory
- Jupyter notebook with solutions and explanations

---

**Course**: CMPT 354 - Database Systems  
**Assignment**: Assignment 4  
**Focus**: MongoDB Operations and Web API Development
