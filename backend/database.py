import mysql.connector

def get_connection():
    conn = mysql.connector.connect(
        host="localhost",       
        user="root",            
        password="Karnenavya@11",
        database="grocery_db"   
    )
    return conn