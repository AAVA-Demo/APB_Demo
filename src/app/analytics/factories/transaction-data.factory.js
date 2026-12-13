(function(){
'use strict';
angular.module('analytics').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api';
const factory={};
factory.fetchTransactions=function(params){
const token=AuthService.getToken();
let url=`${API_BASE}/transactions`;
const queryParams=[];
if(params){
if(params.startDate)queryParams.push(`startDate=${params.startDate}`);
if(params.endDate)queryParams.push(`endDate=${params.endDate}`);
if(params.category)queryParams.push(`category=${params.category}`);
}
if(queryParams.length>0){
url+=`?${queryParams.join('&')}`;
}
return $http.get(url,{headers:{Authorization:`Bearer ${token}`},cache:true}).then(res=>res.data).catch(err=>{
console.error('Error fetching transactions:',err);
return $q.reject(err);
});
};
return factory;
}]);
})();