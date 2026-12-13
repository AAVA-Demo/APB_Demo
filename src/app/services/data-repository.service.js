(function(){
'use strict';
angular.module('creditCardApp').service('DataRepositoryService',['$cacheFactory',function($cacheFactory){
var vm=this;
var cache=$cacheFactory('dataCache');
vm.get=function(key){
return cache.get(key);
};
vm.put=function(key,value){
cache.put(key,value);
};
vm.remove=function(key){
cache.remove(key);
};
vm.clear=function(){
cache.removeAll();
};
}]);
})();