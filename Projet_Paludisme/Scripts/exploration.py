import pandas as pd

file_path="Data_Base/malaria-parasitemia_subnational_cmr.xlsx"

df_Malaria=pd.read_excel(file_path, sheet_name="malaria-parasitemia_subnational_cmr", header=0)

print("DataFrame loaded successfully!")

