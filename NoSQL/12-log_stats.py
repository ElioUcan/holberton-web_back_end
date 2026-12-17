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

    count_documents = collection.count()
    count_get = collection.count_documents({"method": "GET"})
    count_post = collection.count_documents{"method": "POST"})
    count_put = collection.count_documents({"method": "PUT"})
    count_patch = collection.count_documents({"method": "PATCH"})
    count_delete = collection.count_documents({"method": "DELETE"})
    count_get_path = collection.count_documents({"method": "GET", "path": "/status"})

    print(f"{count_documents} logs")
    print(f"""Methods:
    \tmethod GET: {count_get}
    \tmethod POST: {count_post}
    \tmethod PUT: {count_put}
    \tmethod PATCH: {count_patch}
    \tmethod DELETE: {count_delete}""")
    print(f"{count_get_path} status check")


if __name__ == "__main__":
    main()
