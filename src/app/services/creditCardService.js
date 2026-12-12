(function(){
'use strict';
angular.module('creditCardApp').service('creditCardService',['$http','$q',function($http,$q){
const API_BASE='/api/creditcards';
this.getCreditCards=function(){
return $http.get(API_BASE).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching credit cards:',error);
return $q.reject(error);
});
};
}]);
})();