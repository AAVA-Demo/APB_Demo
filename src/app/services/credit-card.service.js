(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q',function($http,$q){
var API_BASE='/api/cards';
this.getCards=function(){
return $http.get(API_BASE).then(function(response){
return response.data||[];
},function(error){
console.error('Error fetching cards:',error);
return $q.reject(error);
});
};
this.getCardById=function(cardId){
return $http.get(API_BASE+'/'+cardId).then(function(response){
return response.data;
},function(error){
console.error('Error fetching card:',error);
return $q.reject(error);
});
};
}]);
})();