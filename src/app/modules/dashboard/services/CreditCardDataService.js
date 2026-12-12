(function(){
'use strict';
angular.module('creditCardApp')
.service('CreditCardDataService',['$http','$q',function($http,$q){
var cache=null;
var cacheTimestamp=null;
var CACHE_DURATION=30000;
this.getAllCreditCards=function(){
var now=Date.now();
if(cache&&cacheTimestamp&&(now-cacheTimestamp)<CACHE_DURATION){
return $q.resolve(cache);
}
return $http.get('/api/creditcards').then(function(response){
cache=response.data;
cacheTimestamp=Date.now();
return cache;
},function(error){
return $q.reject(error);
});
};
this.clearCache=function(){
cache=null;
cacheTimestamp=null;
};
}]);
})();