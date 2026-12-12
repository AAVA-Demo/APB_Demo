(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
var cachedCards=null;
self.fetchCreditCards=function(userId){
if(cachedCards){
return $q.resolve(cachedCards);
}
var token=AuthService.getToken();
return $http.get('/api/creditcards',{params:{userId:userId},headers:{'Authorization':'Bearer '+token}}).then(function(response){
cachedCards=response.data;
return cachedCards;
},function(error){
return $q.reject(error);
});
};
self.clearCache=function(){
cachedCards=null;
};
}]);
})();