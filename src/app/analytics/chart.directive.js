(function(){
'use strict';
angular.module('analytics.spending').directive('chartDirective',[function(){
return{
restrict:'E',scope:{data:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
function renderChart(){
if(chart){chart.destroy();}
if(!scope.data||!scope.data.categoryData){return;}
var labels=scope.data.categoryData.map(function(c){return c.category;});
var values=scope.data.categoryData.map(function(c){return c.totalAmount;});
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending by Category',data:values,backgroundColor:'rgba(54,162,235,0.6)'}]},options:{responsive:true,maintainAspectRatio:false}});
}
scope.$on('updateCharts',function(event,data){
scope.data=data;
renderChart();
});
scope.$watch('data',function(newVal){
if(newVal){renderChart();}
},true);
}
};
}]);
})();