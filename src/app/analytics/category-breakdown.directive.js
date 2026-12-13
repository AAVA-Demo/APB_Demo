(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('categoryBreakdown',[function(){
return{restrict:'E',scope:{data:'=',onSelect:'&'},template:'<div><canvas id="categoryBreakdownChart" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
const ctx=document.getElementById('categoryBreakdownChart').getContext('2d');
const labels=newData.map(function(d){return d.categoryName;});
const values=newData.map(function(d){return d.totalAmount;});
const chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending by Category',data:values,backgroundColor:'#36A2EB'}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
const idx=item[0]._index;
scope.onSelect({category:newData[idx]});
scope.$apply();
}
}}});
}
});
}};
}]);
})();