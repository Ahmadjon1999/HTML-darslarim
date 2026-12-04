# sonlar = [1, 2, 2, 3, 3, 3]
# natija = []
# sett = set()
# for i in sonlar:
#     if i not in sett:
#         sett.add(i)
#         natija.append(i)
# print(natija)
#
#
# print(list(set(sonlar)))
# print(list(dict.fromkeys(sonlar, 0)))   # [1, 2, 3]


# talaba = {"ism": "Ali", "yosh": 20}
#
# talaba["shahar"] = "Toshkent"
#
# talaba["yosh"] = 21
#
# javob  = talaba.get("tel", "yoq")
#
# print(talaba )
# print(javob)





# talaba = {"ism": "Ali", "yosh": 21, "shahar": "Toshkent"}
#
# for k, v in talaba.items():
#     print(f"{k}:{v}")





#
# a = 20
#
# if a > 0:
#     a += 1
#
# print(a)



a = 1
b = 2
c = 3

def sum(x , y, z):
    return x * y * z


w = sum(a, b, c)

r = sum(12, 13, 14)

print(w)
print(r)