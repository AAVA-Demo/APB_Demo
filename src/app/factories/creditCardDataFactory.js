(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardDataFactory',['$http','$q',function($http,$q){
const API_BASE='/api';
return{
fetchCreditCards:function(){
return $http.get(API_BASE+'/creditcards').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching credit cards:',error);
return $q.reject(error);
});
},
fetchAllCards:function(){
return this.fetchCreditCards();
},
fetchCardDetails:function(cardId){
return $http.get(API_BASE+'/creditcards/'+cardId+'/analysis').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching card details:',error);
return $q.reject(error);
});
}
};
}]);
})();