(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionFactory',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
return{
getMonthlyTransactions:function(month){
const params=month?'?month='+month:'?month=current';
return $http.get(API_BASE+params).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
},
getTransactions:function(startDate,endDate){
const params='?start='+startDate+'&end='+endDate;
return $http.get(API_BASE+params).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
};
}]);
})();