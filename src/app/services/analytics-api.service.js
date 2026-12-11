(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsApiService',['$q','$cacheFactory',function($q,$cacheFactory){
var cache=$cacheFactory('analyticsCache');
var mockAnalytics={categoryWiseSpend:[{category:'Food & Dining',amount:8500},{category:'Fuel',amount:3200},{category:'Shopping',amount:12000},{category:'Travel',amount:15000},{category:'Entertainment',amount:4500},{category:'Utilities',amount:2800},{category:'Healthcare',amount:3500},{category:'Education',amount:5000},{category:'Miscellaneous',amount:2000}],monthlyTrend:[{month:'Jan 2024',amount:45000},{month:'Feb 2024',amount:48000},{month:'Mar 2024',amount:52000},{month:'Apr 2024',amount:49000},{month:'May 2024',amount:51000},{month:'Jun 2024',amount:53000},{month:'Jul 2024',amount:50000},{month:'Aug 2024',amount:54000},{month:'Sep 2024',amount:56000},{month:'Oct 2024',amount:55000},{month:'Nov 2024',amount:57000},{month:'Dec 2024',amount:56500}],cardWiseSpend:[{cardId:'CC001',cardName:'Visa Platinum',amount:25000},{cardId:'CC002',cardName:'MasterCard Gold',amount:18000},{cardId:'CC003',cardName:'Amex Blue',amount:13500}]};
this.getAnalytics=function(period){
var cacheKey='analytics_'+period;
var cached=cache.get(cacheKey);
if(cached){
var deferred=$q.defer();
deferred.resolve(cached);
return deferred.promise;
}
var deferred=$q.defer();
setTimeout(function(){
cache.put(cacheKey,mockAnalytics);
deferred.resolve(mockAnalytics);
},800);
return deferred.promise;
};
}]);
})();