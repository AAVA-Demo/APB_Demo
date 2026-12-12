(function(){
'use strict';
angular.module('creditCardApp').service('PollingService',['$interval','$rootScope',function($interval,$rootScope){
const self=this;
let pollingPromise=null;
self.startPolling=function(callback,interval){
if(pollingPromise)return;
pollingPromise=$interval(function(){
callback();
},interval||10000);
};
self.stopPolling=function(){
if(pollingPromise){
$interval.cancel(pollingPromise);
pollingPromise=null;
}
};
self.onDestroy=function(scope){
scope.$on('$destroy',function(){
self.stopPolling();
});
};
}]);
})();