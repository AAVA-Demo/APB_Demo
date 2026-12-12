(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['$http','$q',function($http,$q){
var vm=this;
var cache={data:null,timestamp:null};
var CACHE_DURATION=10000;
vm.getKPIData=function(){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<CACHE_DURATION){
return $q.resolve(cache.data);
}
return $http.get('/api/creditcards/kpi').then(function(response){
cache.data=response.data;
cache.timestamp=Date.now();
return response.data;
},function(error){
return $q.reject(error);
});
};
vm.getCards=function(){
return $http.get('/api/creditcards').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();