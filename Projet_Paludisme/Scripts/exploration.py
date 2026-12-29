import pandas as pd

file_path="Data_Base/malaria-parasitemia_subnational_cmr.xlsx"

df_Malaria=pd.read_excel(file_path)

print("DataFrame loaded successfully!")