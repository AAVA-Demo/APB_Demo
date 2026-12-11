(function(){
'use strict';
angular.module('creditCardApp').factory('transactionFactory',['$http','$q',function($http,$q){
var API_BASE='/api';
return{getTransactions:function(months){
var params={months:months||12};
return $http.get(API_BASE+'/transactions/categorized',{params:params}).then(function(response){
return response.data;
},function(error){return $q.reject(error);});
}};
}]);
})();