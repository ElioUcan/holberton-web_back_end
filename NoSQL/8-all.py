#!/usr/bin/env python3

from pymongo import MongoClient, mongo_collection

client = MongoClient()


def list_all(mongo_collection):
    if mongo_collection.find():
        return []
    return mongo_collection.find()

