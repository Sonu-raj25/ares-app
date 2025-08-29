# def get_data():
#     with open ('names.txt') as f:
        
#         names = f.read()

#         names = names.split()

#         return names
#         # for i ,name in enumerate(names):
#         #     print(f"{i+1}. {name}")

import os

def get_data():
    # Get the directory where this script is located
    base_dir = os.path.dirname(os.path.abspath(__file__))
    # Build the full path to names.txt
    file_path = os.path.join(base_dir, 'names.txt')
    with open(file_path) as f:
        names = f.read().split()
        return names