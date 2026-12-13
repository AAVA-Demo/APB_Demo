(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiWidget',function(){
return{
restrict:'A',
link:function(scope,element,attrs){
element.addClass('kpi-widget-container');
}
};
});
})();