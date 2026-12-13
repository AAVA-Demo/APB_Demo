(function(){
'use strict';
angular.module('creditCardApp').directive('visualizationEngineDirective',[function(){
return{
restrict:'E',scope:{insightsData:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
function renderVisualization(){
if(chart){chart.destroy();}
if(!scope.insightsData||!scope.insightsData.categoryInsights){return;}
var labels=scope.insightsData.categoryInsights.map(function(c){return c.category;});
var values=scope.insightsData.categoryInsights.map(function(c){return c.totalSpend;});
chart=new Chart(ctx,{type:'doughnut',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#E7E9ED','#8E44AD','#3498DB']}]},options:{responsive:true,maintainAspectRatio:false}});
}
scope.$on('updateInsights',function(event,data){
scope.insightsData=data;
renderVisualization();
});
scope.$watch('insightsData',function(newVal){
if(newVal){renderVisualization();}
},true);
}
};
}]);
})();