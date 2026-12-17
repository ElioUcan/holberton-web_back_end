#!/usr/bin/env python3

"""
Module using pymongo
"""


def list_all(mongo_collection):
    """List all documents of a mongodb collection"""
    return list(mongo_collection.find())
