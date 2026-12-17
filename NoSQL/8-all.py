#!/usr/bin/env python3


def list_all(mongo_collection):
    """List all documents of a mongodb collection"""
    cursor = list(mongo_collection.find())
    if cursor == []:
        return cursor
    else:
        return cursor
