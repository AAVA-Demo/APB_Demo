(function(){
'use strict';
angular.module('spendingAnalytics').directive('analyticsFilter',[function(){
return{
restrict:'E',
scope:{
filters:'='
},
templateUrl:'src/app/modules/analytics/views/analytics-filter.html'
};
}]);
})();