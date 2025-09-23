#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#define MAX_REGISTRATIONS 5
#define MAX_PRIORITY 3

struct Node {
    char name[50];
    char time[50];
    struct Node* next;
};

struct Node* front = NULL;
struct Node* rear = NULL;
int queueCount = 0;

struct Node* waitingFront = NULL;
struct Node* waitingRear = NULL;

struct Node* top = NULL;
int priorityCount = 0;

struct Node* createNode(char name[]) {
    struct Node* newnode = (struct Node*)malloc(sizeof(struct Node));
    strcpy(newnode->name, name);

    time_t t = time(NULL);
    struct tm* tm_info = localtime(&t);
    strftime(newnode->time, 50, "%Y-%m-%d %H:%M:%S", tm_info);

    newnode->next = NULL;
    return newnode;
}

void enqueue(char name[]) {
    struct Node* newnode = createNode(name);

    if (queueCount < MAX_REGISTRATIONS) {
        if (rear == NULL) {
            front = rear = newnode;
        } else {
            rear->next = newnode;
            rear = newnode;
        }
        queueCount++;
        printf("Registered: %s at %s\n", name, newnode->time);
    } else {
        if (waitingRear == NULL) {
            waitingFront = waitingRear = newnode;
        } else {
            waitingRear->next = newnode;
            waitingRear = newnode;
        }
        printf("Added to waiting list: %s at %s\n", name, newnode->time);
    }
}

void dequeue() {
    if (front == NULL) {
        printf("Registration queue is empty!\n");
        return;
    }

    struct Node* temp = front;
    front = front->next;
    if (front == NULL) rear = NULL;

    printf("Cancelled registration: %s\n", temp->name);
    free(temp);
    queueCount--;

    if (waitingFront != NULL) {
        struct Node* promote = waitingFront;
        waitingFront = waitingFront->next;
        if (waitingFront == NULL) waitingRear = NULL;

        if (rear == NULL) {
            front = rear = promote;
        } else {
            rear->next = promote;
            rear = promote;
        }
        queueCount++;
        printf("Moved from waiting list: %s at %s\n", promote->name, promote->time);
    }
}

void displayQueue() {
    if (front == NULL) {
        printf("Main queue is empty!\n");
        return;
    }

    printf("Main Queue:\n");
    struct Node* temp = front;
    while (temp != NULL) {
        printf("- %s [%s]\n", temp->name, temp->time);
        temp = temp->next;
    }
}

void push(char name[]) {
    if (priorityCount >= MAX_PRIORITY) {
        printf("Priority list full! Cannot add %s\n", name);
        return;
    }

    struct Node* newnode = createNode(name);
    newnode->next = top;
    top = newnode;
    priorityCount++;

    printf("Priority Registered: %s at %s\n", name, newnode->time);
}

void pop() {
    if (top == NULL) {
        printf("Priority list is empty!\n");
        return;
    }

    struct Node* temp = top;
    top = top->next;
    printf("Removed from priority: %s\n", temp->name);
    free(temp);
    priorityCount--;
}

void displayStack() {
    if (top == NULL) {
        printf("Priority list is empty!\n");
        return;
    }

    printf("Priority Stack:\n");
    struct Node* temp = top;
    while (temp != NULL) {
        printf("- %s [%s]\n", temp->name, temp->time);
        temp = temp->next;
    }
}

void displayWaitingList() {
    if (waitingFront == NULL) {
        printf("Waiting list is empty!\n");
        return;
    }

    printf("Waiting List:\n");
    struct Node* temp = waitingFront;
    while (temp != NULL) {
        printf("- %s [%s]\n", temp->name, temp->time);
        temp = temp->next;
    }
}

void search(char name[]) {
    struct Node* temp;

    temp = front;
    while (temp != NULL) {
        if (strcmp(temp->name, name) == 0) {
            printf("%s found in Main Queue\n", name);
            return;
        }
        temp = temp->next;
    }

    temp = top;
    while (temp != NULL) {
        if (strcmp(temp->name, name) == 0) {
            printf("%s found in Priority List\n", name);
            return;
        }
        temp = temp->next;
    }

    temp = waitingFront;
    while (temp != NULL) {
        if (strcmp(temp->name, name) == 0) {
            printf("%s found in Waiting List\n", name);
            return;
        }
        temp = temp->next;
    }

    printf("%s not found in any list.\n", name);
}

int main() {
    int choice;
    char name[50];

    do {
        printf("\n--- Event Registration Menu ---\n");
        printf("1. Register\n");
        printf("2. Cancel Registration\n");
        printf("3. Register with Priority\n");
        printf("4. Remove Priority Registration\n");
        printf("5. Display All Lists\n");
        printf("6. Search Participant\n");
        printf("7. Exit\n");
        printf("Enter your choice: ");
        scanf("%d", &choice);
        getchar(); 

        switch (choice) {
            case 1:
                printf("Enter name: ");
                fgets(name, 50, stdin);
                name[strcspn(name, "\n")] = 0;
                enqueue(name);
                break;
            case 2:
                dequeue();
                break;
            case 3:
                printf("Enter priority name: ");
                fgets(name, 50, stdin);
                name[strcspn(name, "\n")] = 0;
                push(name);
                break;
            case 4:
                pop();
                break;
            case 5:
                displayQueue();
                displayStack();
                displayWaitingList();
                break;
            case 6:
                printf("Enter name to search: ");
                fgets(name, 50, stdin);
                name[strcspn(name, "\n")] = 0;
                search(name);
                break;
            case 7:
                printf("Exiting...\n");
                break;
            default:
                printf("Invalid option. Try again.\n");
        }

    } while (choice != 7);

    return 0;
}
