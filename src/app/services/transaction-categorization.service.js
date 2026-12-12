(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionCategorizationService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
return{
getCategorizedTransactions:function(startDate,endDate){
const params={
from:startDate.toISOString().split('T')[0],
to:endDate.toISOString().split('T')[0]
};
return $http.get(`${API_BASE}/categorized`,{params:params}).then(response=>response.data).catch(error=>{
console.error('Error fetching categorized transactions:',error);
return $q.reject(error);});
}
};
}]);
})();