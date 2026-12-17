#!/usr/bin/env python3

"""
Module of pagination
with a pagination function
"""


def index_range(page: int, page_size: int) -> tuple[int, int]:
    """
    Returns the start index and end index in the
    corresponding range of indexes to return in a list
    for those particular pagination parameters
    """
    end_index = page * page_size
    start_index = end_index - page_size
    return (start_index, end_index)
