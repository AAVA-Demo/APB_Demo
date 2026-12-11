(function(){
'use strict';
angular.module('spendingAnalytics.module').directive('spendingChart',['categoryClassificationFactory',function(categoryClassificationFactory){
return{
restrict:'E',scope:{data:'=',type:'@',onCategoryClick:'&'},template:'<canvas id="spendingChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
if(chart)chart.destroy();
var labels=[];
var values=[];
var colors=[];
if(scope.type==='category'){
newData.forEach(function(item){
labels.push(item.category);
values.push(item.totalAmount);
colors.push(categoryClassificationFactory.getCategoryColor(item.category));
});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
var idx=item[0]._index;
var category=labels[idx];
scope.onCategoryClick({category:category});
scope.$apply();
}
}}});
}else if(scope.type==='trend'){
newData.forEach(function(item){
labels.push(item.month);
values.push(item.totalSpend);
});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
},true);
}
};
}]);})();