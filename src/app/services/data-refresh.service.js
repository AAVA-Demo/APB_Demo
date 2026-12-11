(function(){
'use strict';
angular.module('creditCardApp').service('DataRefreshService',['$interval','CreditCardDataFactory','$rootScope',function($interval,$factory,$rootScope){
var service=this;
var refreshInterval=null;
service.startPolling=function(callback,intervalMs){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
$factory.getAllCards().then(function(cards){
if(callback){
callback(cards);
}
$rootScope.$broadcast('dataRefreshed',cards);
}).catch(function(error){
console.error('Data refresh failed:',error);
});
},intervalMs||10000);
};
service.stopPolling=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();