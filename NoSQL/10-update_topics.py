#!/usr/bin/env python3

"""
Module of pymongo
"""


def update_topics(mongo_collection, name, topics):
    """Update a lot of topics filtering by name"""
    filter = {"name": name}
    update = {'$set': {"topics": topics}}
    mongo_collection.update_many(filter, update)
