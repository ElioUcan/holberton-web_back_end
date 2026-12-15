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
    """Server class to paginate a database of popular baby names.
    """
    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self):
        self.__dataset = None

    def dataset(self) -> List[List]:
        """Cached dataset
        """
        if self.__dataset is None:
            with open(self.DATA_FILE) as f:
                reader = csv.reader(f)
                dataset = [row for row in reader]
            self.__dataset = dataset[1:]

        return self.__dataset

    def get_page(self, page: int = 1, page_size: int = 10) -> List[List]:
            assert page > 0 and page_size > 0, "page and page_size must be greater than 0"
            assert isinstance(page, int) and isinstance(page_size, int), "page and page_size must be an integer"
            start, end = index_range(page=page, page_size=page_size)
            ds = (self.dataset())
            if end > len(ds):
                 return []
            else:
                 return ds[start:end]
    
    def get_hyper(self, page: int = 1, page_size: int = 10) -> dict:
         ds = self.dataset()
         data = self.get_page(page, page_size)
         start, end  = index_range(page, page_size)
         print(start,end)
         prev_page = page - 1
         next_page = page + 1

         return {"page_size": page_size,
                 "page": page,
                 "data": data,
                 "next_page": next_page if ds[next_page] != None  else None,
                 "prev_page": prev_page if prev_page > 0 else None,
                 "total_pages": int(len(ds) / page_size)}
        
server  = Server()

print(server.get_hyper(2427,8)) # Este es el limite seguir mañana