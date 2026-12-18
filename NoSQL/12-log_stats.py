#!/usr/bin/env python3

"""
Module of pymongo
"""

from pymongo import MongoClient


def main():
    """Prints the required stats of the nginx collection"""
    client = MongoClient("localhost", 27017)
    db = client.logs
    collection = db.nginx
    methods = ["GET", "POST", "PUT", "PATCH", "DELETE"]
    count_all = collection.count_documents({})
    count_get_path = collection.count_documents(
        {"method": "GET", "path": "/status"}
    )
    print(f"{count_all} logs")
    print("Methods:")
    for method in methods:
        print(
            f"\tmethod {method}: "
            f"{collection.count_documents({'method': method})}"
        )
    print(f"{count_get_path} status check")


if __name__ == "__main__":
    main()
