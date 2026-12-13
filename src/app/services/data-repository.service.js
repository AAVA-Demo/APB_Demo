(function(){
'use strict';
angular.module('creditCardApp').service('DataRepositoryService',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('dataCache');
this.get=function(key){
return cache.get(key);
};
this.put=function(key,value){
cache.put(key,value);
};
this.remove=function(key){
cache.remove(key);
};
this.removeAll=function(){
cache.removeAll();
};
}]);
})();