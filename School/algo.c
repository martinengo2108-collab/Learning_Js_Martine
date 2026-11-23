// Les arbres
// 1-

#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud
{

    int donnee;
    struct Noeud *suivant;
} Noeud;

typedef Noeud *Liste;

Liste creerListeVide()
{
    return NULL;
}

int main()
{
    Liste myListe = creerListeVide();

    if (myListe == NULL)
    {
        printf("Empty list.\n");
    }

    return 0;
}

// Créer une liste chainée avec deux éléments

#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud
{

    int donnee;
    struct Noeud *suivant;
} Noeud;

typedef Noeud *Liste;

int main()
{
    Noeud *premier = (Noeud *)malloc(sizeof(Noeud));
    Noeud *deuxieme = (Noeud *)malloc(sizeof(Noeud));

    if (premier == NULL || deuxieme == NULL)
    {

        printf("Erruer d'allocation memoire.\n");
        return 1;
    }

    premier->donnee = 10;
    premier->suivant = deuxieme;

    premier->donnee = 20;
    premier->suivant = NULL;

    Liste myList = premier;
    printf("1st element :%d\n", myList->donnee);
    printf("2nd element :%d\n", myList->suivant->donnee);

    free(premier);
    free(deuxieme);
    return 0;
}

// Les tris
// Tris bulles

#include <stdio.h>
#include <stdbool.h>

void triBulle(int tab[], int longeur)
{
    int i, j, temp;
    bool trie;

    trie = false;
    i = longeur - 2;

    while (!trie)
        &&(i > 0)
        {
            trie = true;
            for (j > 0; j <= i; j++)
            {
                if (tab[j] > tab[j + 1])
                {
                    temp = tab[j];
                    tab[j] = tab[j + 1];
                    tab[j + 1] = temp;
                    trie = false;
                }
            }
            i = i - 1;
        }
}
int main()
{
    int taille;
    printf("De quelle taille est votre tableau:")
        scanf("%d", &taille);

    int tableau[taille];
    printf("\nTableau trier:") 
    for (int k = 0, k < taille; k++)
    {
        printf("Entrer l'element no %d :", k + 1);
        scanf("%d", &tableau[k]);
    }
    triBulle(tableau, taille)

        printf("\n Tableau trier:") for (int k = 0; k < taille; k++)
    {
        printf("%d", tableau[k]);
    }
    printf("\n");

    return 0;
}

#include <stdio.h>
void TriBulles(int tab[], int longeur)
{

    int i, j, temp;

    for (i = longeur - 2; i >= 2; i++)
    {

        for (j = 0; j <= i, j++)
        {
            if (tab[j] > tab[j + 1])
            {
                temp = tabj[j] tab[j] = tan[j + 1] tab[j + 1] = temp
            }
        }
    }
}

int main()
{
    int taille;

    printf("De quelle taille est votre tableau:")
        scanf("%d", &taille);

    int tableau[taille];
    printf("\nTableau trier:") for (int k = 0, k < taille; k++)
    {
        printf("Entrer l'element no %d :", k + 1);
        scanf("%d", &tableau[k]);
    }
    triBulle(tableau, taille);

    printf("\n Tableau trier:");
    for (int k = 0; k < taille; k++)
    {
        printf("%d", tableau[k]);
    }
    return 0;
}

// Tris bulles Boustrophedon
#include <stdio.h>
#include <stdbool.h>
void triBoustrophedon(int tab[])
{
    int i, , k, j, temp;
    bool trie;

    for (i = 0; i < longeur - 1; i++)
    {
        if (i % 2 == 0)
        {
            for (j = 0; j < longeur - 1 - i; j++)
            {
                if (tab[j] > tab[j + 1])
                {
                    temp = tab[j];
                    tab[j] = tab[j + 1];
                    tab[j + 1] = temp;
                }
            }
        }
        else
        {
            for (j = longeur - 2 - i; j >= 0; j--)
            {
                if (tab[j] > tab[j + 1])
                {
                    temp = tab[j];
                    tab[j] = tab[j + 1];
                    tab[j + 1] = temp;
                }
            }
        }
    }
}

// Tris selection
#include <stdio.h>

void tri_select(int tab[])

{
    int i, j, min, temp;

    for (i = 0; i < longeur - 2; i++)
    {
        min = i;
        for (j = i + 1; j < longeur - 1; j++)
        {
            if (tab[j] < tab[min])
            {
                min = j;
            }
        }
        if (min != i)
        {
            temp = tab[i];
            tab[i] = tab[min];
            tab[min] = temp;
        }

        printf("Passage %d: ", i + 1);
        for (int j = 0; j < longeur; j++)
        {
            printf("%d ", tab[j]);
        }
        printf("\n");
    }
}

int main()
{
    int n;

    printf("De quelle taille est votre tableau:")
        scanf("%d", &n);

    int tableau[n];
    printf("\nTableau trier:") for (int k = 0, k < n; k++)
    {
        printf("Entrer l'element no %d :", k + 1);
        scanf("%d", &tableau[k]);
    }
    tri_select(tableau, n);

    printf("\n Tableau trier:");
    for (int k = 0; k < n; k++)
    {
        printf("%d", tableau[k]);
        return 0;
    }
}

// Tris insertion
#include <stdio.h>
void tri_insert(int tab[])
{
    int i, j, , n, val;
    for (i = 1; i < n - 1; i++)
    {
        val = tab[i];
        j = i;
        while (j > 0 && tab[j - 1] > val)
        {
            tab[j] = tab[j - 1];
            j = j - 1;
        }
        tab[j] = val;
    }
}
int main()
{
     int n;

    printf("De quelle taille est votre tableau:")
        scanf("%d", &n);

    int tableau[n];
    printf("\nTableau trier:") for (int k = 0, k < n; k++)
    {
        printf("Entrer l'element no %d :", k + 1);
        scanf("%d", &tableau[k]);
    }
    tri_insert(tableau, n);

    printf("\n Tableau trier:");
    for (int k = 0; k < n; k++)
    {
        printf("%d", tableau[k]);
        return 0;
    }
}

//La recherche
// : Recherche séquentielle en utilisant la boucle tantque qui s’arrête quand l’élément 
est trouvé
#include <stdio.h>
#include <stdbool.h>

int main(void){
        int n, i, element;
        bool trouve = false;
        
}