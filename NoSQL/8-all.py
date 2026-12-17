#!/usr/bin/env python3

def list_all(mongo_collection):
    cursor = list(mongo_collection.find())
    if cursor == []:
        return []
    return cursor
