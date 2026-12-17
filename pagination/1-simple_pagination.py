#!/usr/bin/env python3

"""
Module of pagination
with a pagination function
"""

import csv
import math
from typing import List


def index_range(page: int, page_size: int) -> tuple[int, int]:
    """
    Returns the start index and end index in the
    corresponding range of indexes to return in a list
    for those particular pagination parameters
    """
    end_index = page * page_size
    start_index = end_index - page_size
    return (start_index, end_index)


class Server:
    """Server class to paginate a database of popular baby names."""

    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self):
        self.__dataset = None

    def dataset(self) -> List[List]:
        """Cached dataset"""
        if self.__dataset is None:
            with open(self.DATA_FILE) as f:
                reader = csv.reader(f)
                dataset = [row for row in reader]
            self.__dataset = dataset[1:]

        return self.__dataset

    def get_page(self, page: int = 1, page_size: int = 10) -> List[List]:
        """Gets the current page data"""
        assert isinstance(page, int) and isinstance(page_size, int), (
            "page and page_size must be an integer"
        )
        assert page > 0 and page_size > 0, (
            "page and page_size must be greater than 0"
        )

        start, end = index_range(page=page, page_size=page_size)
        ds = self.dataset()
        if start > len(ds):
            return []
        else:
            return ds[start:end]
