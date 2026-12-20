#include<iostream>
using namespace std;
int main(){
    // int arr[]={0,1,1,0,0};
    // for(int i=0;i<4;i++){
    //     int index=i;
    //     for(int j=i+1;j<5;j++){
    //         if(arr[index]<arr[j]){
    //             index=j;
               
    //         }
    //         swap(arr[i],arr[index]);
    //     }

    // }
    // for(int i=5-2;i>=0;i--){
    //     for(int j=0;j<=i;j++){
    //         if(arr[j]<arr[j+1]){
    //             swap(arr[j],arr[j+1]);
    //         }
    //     }
    // }
    // for(int i=0;i<5;i++){
    //     cout<<arr[i];
    // }
    int arr[]={3,4,-2,5,8,20,-10,8};
    int sum=0;
    for(int i=0;i<8;i++){
        sum+=arr[i];
    }
    int suffix=0;
    for(int j=7;j>0;j--){
        suffix+=arr[j];
        if(suffix==(sum-suffix)){
            cout<<"yes it does exist";
        }

    }
    cout<<"NO it does not exist";
    
    // int sum=24;
    // for(int i=0;i<3;i++){
    //     int start=i+1;
    //     int end=3;
    //     while(start<=end){
    //         int target=sum-arr[i];
    //         int mid=(start+end)/2;
    //         if(arr[mid]==target){
    //             cout<<"sum found";
    //            break;
    //         }
    //         else if(arr[mid]<target){
    //             start=mid+1;
    //         }
    //         else{
    //             end=mid-1;
    //         }
            
            
    //     }
    // }

    return 0;
}