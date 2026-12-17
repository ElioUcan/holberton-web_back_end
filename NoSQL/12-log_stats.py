#!/usr/bin/env python3

"""
Module of pymongo
"""

from pymongo import MongoClient


def main():
    """Prints the required stats of the nginx collection"""
    client = MngoClient("localhost", 27017)
    db = client.logs
    collection = db.nginx

    count_documents = collection.count()
    count_get = count(collection.find({"method": "GET"}))
    count_post = count(collection.find({"method": "POST"}))
    count_put = count(collection.find({"method": "PUT"}))
    count_patch = count(collection.find({"method": "PATCH"}))
    count_delete = count(collection.find({"method": "DELETE"}))
    count_get_path = count(
        collection.fin({"method": "GET", "path": "/status"})
    )
    print(f"{count_documents} logs")
    print(f"""Methods:
        method GET: {count_get}
        method POST: {count_post}
        method PUT: {count_put}
        method PATCH: {count_patch}
        method DELETE: {count_delete}
        """)
    print(f"{count_get_path} status check")


if __name__ == "__main__":
    main()
