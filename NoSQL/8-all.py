#!/usr/bin/env python3

def list_all(mongo_collection):
    cursor = mongo_collection.find()
    if cursor is None:
        return []
    return list(cursor)
