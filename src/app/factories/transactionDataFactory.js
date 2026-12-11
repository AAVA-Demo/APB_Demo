(function(){
'use strict';
angular.module('creditCardApp').factory('transactionDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
fetchTransactions:function(){
return $http.get(API_BASE+'/transactions').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
}
};
}]);
})();