(function(){
'use strict';
angular.module('analytics').factory('TransactionDataFactory',['$cacheFactory',function($cacheFactory){
const factory={};
const cache=$cacheFactory('transactionCache');
factory.cacheData=function(userId,data){
cache.put(userId,data);
};
factory.getCachedData=function(userId){
return cache.get(userId);
};
factory.clearCache=function(){
cache.removeAll();
};
return factory;
}]);
})();