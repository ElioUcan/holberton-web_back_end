#!/usr/bin/env python3

def list_all(mongo_collection):
    if len(mongo_collection.find()):
        return []
    return list(mongo_collection.find())
