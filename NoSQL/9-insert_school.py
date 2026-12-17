#!/usr/bin/env python3

"""
Module with pymongo
"""


def insert_school(mongo_collection, **kwargs):
    """Inserts a document in a collection"""
    return mongo_collection.insert_one(kwargs).inserted_id
