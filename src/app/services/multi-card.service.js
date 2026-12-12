(function(){
'use strict';
angular.module('creditCardApp')
.service('MultiCardService',['$http','$q',function($http,$q){
const self=this;
self.getAllCards=function(){
return $http.get('/api/cards').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching all cards:',error);
return $q.reject(error);
});
};
self.getCardSpend=function(cardId){
return $http.get('/api/cards/'+cardId+'/spend').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching card spend:',error);
return $q.reject(error);
});
};
}]);
})();